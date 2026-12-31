
from flask import Flask, request, jsonify , session
from flask_cors import CORS
import pymysql
import bcrypt
import os
import re
import numpy as np
from datetime import datetime
import logging
from werkzeug.utils import secure_filename
from recommender import load_and_prepare_data , build_model


# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Load data and model
df = load_and_prepare_data("./dataset/merged_dataset.csv")
model, tfidf_matrix = build_model(df)

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# Database configuration
app.config['MYSQL_HOST'] = os.environ.get('MYSQL_HOST', 'localhost')
app.config['MYSQL_USER'] = os.environ.get('MYSQL_USER', 'root')
app.config['MYSQL_PASSWORD'] = os.environ.get('MYSQL_PASSWORD', '')
app.config['MYSQL_DB'] = os.environ.get('MYSQL_DB', 'user_management')

def get_db_connection():
    try:
        conn = pymysql.connect(
            host=app.config['MYSQL_HOST'],
            user=app.config['MYSQL_USER'],
            password=app.config['MYSQL_PASSWORD'],
            database=app.config['MYSQL_DB'],
            cursorclass=pymysql.cursors.DictCursor,
            charset='utf8mb4'
        )
        logging.info("Database connection successful")
        return conn
    except pymysql.Error as e:
        logging.error(f"Error connecting to database: {e}")
        return None



@app.route('/recommend' , methods = ['POST'])
def recomment_product():
    try:
        product_name = request.args.get('product_name')        
        index = df[df['productDisplayName'] == product_name].index[0]
        distances, indices = model.kneighbors(tfidf_matrix[index], n_neighbors=6)        
        recommended_indices = indices.flatten()[1:  ]
        links = [{'url' : df.iloc[idx]['link'] , 'price' : f'{np.random.normal(2000 , 500 , size = 1)[0]}$'} for idx in recommended_indices]            
        # print(links)
        return jsonify({'success' : links}) , 200
    except Exception as e:
        print(e)    
        return jsonify({'Error' : f'{e}'}) , 404


@app.route('/products' , methods = ['GET'])
def get_product_names():
    try:
        products = df['productDisplayName']        
        return jsonify({'success' : products.to_list()}) , 200
    except Exception as e:
        return jsonify({'error' : e}) , 404
    

@app.route('/signup', methods=['POST'])
def signup():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'Invalid JSON data'}), 400

        username = data.get('username')
        email = data.get('email')
        password = data.get('password')

        if not username or not email or not password:
            return jsonify({'error': 'Missing required fields'}), 400

        if not re.match(r'^[a-zA-Z0-9_]{4,20}$', username):
            return jsonify({'error': 'Username must be 4-20 characters and contain letters, numbers, or underscores'}), 400

        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
            return jsonify({'error': 'Invalid email format'}), 400

        if len(password) < 8 or not re.search(r'\d', password) or not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
            return jsonify({'error': 'Password must be at least 8 characters with a number and special character'}), 400

        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to database'}), 500

        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT id FROM user_mail WHERE username = %s OR email = %s", (username, email))
                result = cursor.fetchone()
                if result:
                    return jsonify({'error': 'Username or email already exists'}), 409

                cursor.execute("INSERT INTO user_mail (username, email, password) VALUES (%s, %s, %s)", 
                               (username, email, hashed_password))
                conn.commit()
                return jsonify({'message': 'Signup successful'}), 201
        except pymysql.Error:
            conn.rollback()
            return jsonify({'error': 'Database error during signup'}), 500
        finally:
            conn.close()
    except Exception:
        logging.exception("Signup failed")
        return jsonify({'error': 'Unexpected error during signup'}), 500


@app.route('/login', methods=['POST'])
def login():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'Invalid JSON data'}), 400

        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({'error': 'Missing email or password'}), 400

        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
            return jsonify({'error': 'Invalid email format'}), 400

        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to database'}), 500

        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT id, username, email, password FROM user_mail WHERE email = %s", (email,))
                user = cursor.fetchone()

                if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
                    return jsonify({
                        'message': 'Login successful', 
                        'username': user['username'], 
                        'userId': user['id']
                    }), 200
                else:
                    return jsonify({'error': 'Invalid email or password'}), 401
        except pymysql.Error:
            return jsonify({'error': 'Database error during login'}), 500
        finally:
            conn.close()
    except Exception:
        logging.exception("Login failed")
        return jsonify({'error': 'Unexpected error during login'}), 500


@app.route('/add_to_cart', methods=['POST'])
def add_to_cart():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'Invalid JSON data'}), 400

        username = data.get('username')
        product_name = data.get('product_name')
        product_price = data.get('product_price')
        product_image = data.get('product_image')
        mobile = data.get('mobile')
        gmail = data.get('gmail')
        address = data.get('address')
        country = data.get('country')
        province = data.get('province')
        city = data.get('city')

        if not all([username, product_name, product_price, mobile, gmail, address, country, province, city]):
            return jsonify({'error': 'Missing required fields'}), 400

        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', gmail):
            return jsonify({'error': 'Invalid email format'}), 400

        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to database'}), 500

        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT id FROM user_mail WHERE username = %s", (username,))
                user = cursor.fetchone()
                if not user:
                    return jsonify({'error': 'User not found'}), 404

                sql = """
                INSERT INTO orders 
                (user_id, username, product_name, product_price, product_image, 
                 mobile, email, address, country, province, city, order_date) 
                VALUES 
                (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, NOW())
                """
                cursor.execute(sql, (
                    user['id'], 
                    username,
                    product_name, 
                    product_price, 
                    product_image,
                    mobile,
                    gmail,
                    address,
                    country,
                    province,
                    city
                ))
                conn.commit()

                return jsonify({
                    'message': 'Order placed successfully',
                    'order_id': cursor.lastrowid
                }), 201
        except pymysql.Error as e:
            logging.error(f"Database error while placing order: {e}")
            conn.rollback()
            return jsonify({'error': 'Database error while placing order'}), 500
        finally:
            conn.close()
    except Exception:
        logging.exception("Order placement failed")
        return jsonify({'error': 'Unexpected error while placing order'}), 500


# New route for handling feedback
@app.route('/send_feedback', methods=['POST'])
def send_feedback():
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'Invalid JSON data'}), 400

        name = data.get('name')
        email = data.get('email')
        message = data.get('message')

        if not name or not email or not message:
            return jsonify({'error': 'Missing required fields'}), 400

        if not re.match(r'^[\w\.-]+@[\w\.-]+\.\w+$', email):
            return jsonify({'error': 'Invalid email format'}), 400

        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to database'}), 500

        try:
            with conn.cursor() as cursor:
                # Insert feedback into the feedback table
                cursor.execute("""
                    INSERT INTO feedback (name, email, message, created_at)
                    VALUES (%s, %s, %s, NOW())
                """, (name, email, message))
                conn.commit()
                return jsonify({'message': 'Feedback sent successfully'}), 201
        except pymysql.Error as e:
            logging.error(f"Database error while sending feedback: {e}")
            conn.rollback()
            return jsonify({'error': 'Database error while sending feedback'}), 500
        finally:
            conn.close()
    except Exception:
        logging.exception("Feedback submission failed")
        return jsonify({'error': 'Unexpected error while sending feedback'}), 500
    
    

@app.route('/user/<int:user_id>', methods=['GET'])
def get_user_profile(user_id):
    """Fetches user profile information (excluding password)."""
    try:
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to the database'}), 500

        try:
            with conn.cursor() as cursor:
                # Select specific fields, avoid selecting password
                # Include profile_pic if you added it
                # sql = "SELECT id, username, email, profile_pic FROM user_mail WHERE id = %s"
                sql = "SELECT id, username, email FROM user_mail WHERE id = %s"
                cursor.execute(sql, (user_id,))
                user = cursor.fetchone()

                if user:
                    logging.info(f"Fetched profile for user ID: {user_id}")
                    return jsonify(user), 200
                else:
                    logging.warning(f"Attempt to fetch profile for non-existent user ID: {user_id}")
                    return jsonify({'error': 'User not found'}), 404
        except pymysql.Error as e:
            logging.error(f"Database error while fetching profile for user {user_id}: {e}")
            return jsonify({'error': 'Database error while fetching user profile'}), 500
        finally:
            if conn:
                conn.close()
                logging.info(f"Database connection closed after fetching profile for user {user_id}.")

    except Exception as e:
        logging.exception(f"An unexpected error occurred while fetching profile for user {user_id}")
        return jsonify({'error': 'An unexpected error occurred while fetching user profile'}), 500

UPLOAD_FOLDER = 'uploads'
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

@app.route('/user/upload-profile-pic', methods=['POST'])
def upload_profile_pic():
    if 'image' not in request.files:
        return jsonify({'success': False, 'message': 'No image part in the request'})

    file = request.files['image']

    if file.filename == '':
        return jsonify({'success': False, 'message': 'No selected file'})

    filename = file.filename
    file.save(os.path.join(UPLOAD_FOLDER, filename))

    
    
    
    


    return jsonify({'success': True, 'message': 'File uploaded successfully', 'filename': filename})


@app.route('/user/profile-picture')
def pic_upload():
    target=os.path.join('./images','test_docs')
    if not os.path.isdir(target):
        os.mkdir(target)    
    file = request.files['file'] 
    filename = secure_filename(file.filename)
    destination="/".join([target, filename])
    file.save(destination)
    session['uploadFilePath']=destination    
    return jsonify(session['uploadFilePath']) , 200


@app.route('/change_password/<int:user_id>', methods=['PUT'])
def change_password(user_id):
    try:
        data = request.get_json()
        old_password = data.get('old_password')
        new_password = data.get('new_password')
        if not old_password or not new_password:
            return jsonify({'error': 'Missing old or new password'}), 400
        if len(new_password) < 8 or not re.search(r'\d', new_password) or not re.search(r'[!@#$%^&*(),.?":{}|<>]', new_password):
            return jsonify({'error': 'Password must be at least 8 characters and include a number and special character'}), 400
        conn = get_db_connection()
        if not conn:
            return jsonify({'error': 'Could not connect to the database'}), 500
        try:
            with conn.cursor() as cursor:
                sql = "SELECT password FROM user_mail WHERE id = %s"
                cursor.execute(sql, (user_id,))
                user = cursor.fetchone()
                if user and bcrypt.checkpw(old_password.encode('utf-8'), user['password'].encode('utf-8')):
                    hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
                    sql = "UPDATE user_mail SET password = %s WHERE id = %s"
                    cursor.execute(sql, (hashed_password, user_id))
                    conn.commit()
                    return jsonify({'message': 'Password updated successfully'}), 200
                else:
                    return jsonify({'error': 'Invalid old password'}), 401
        except pymysql.Error as e:
            logging.error(f"Database error while changing password: {e}")
            conn.rollback()
            return jsonify({'error': 'Database error while changing password'}), 500
        finally:
            conn.close()
    except Exception as e:
        logging.exception("An unexpected error occurred while changing password")
        return jsonify({'error': 'An unexpected error occurred while changing password'}), 500

from flask import send_from_directory

@app.route('/uploads/<filename>')
def get_uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
