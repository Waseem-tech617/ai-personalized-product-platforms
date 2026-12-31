# recommender/recommender.py

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors

def load_and_prepare_data(csv_path):
    df = pd.read_csv(csv_path)

    # Fill missing values with appropriate fallbacks
    df.fillna({
        'baseColour': df['baseColour'].mode()[0],
        'season': df['season'].mode()[0],
        'usage': df['usage'].mode()[0],
        'productDisplayName': 'Unknown Product',
        'year': df['year'].median(),
        'link': ''
    }, inplace=True)
    
    df['year'] = df['year'].astype(int)

    # Combine relevant features for content-based filtering
    df['combined_features'] = (
        df['gender'].astype(str) + ' ' +
        df['masterCategory'].astype(str) + ' ' +
        df['subCategory'].astype(str) + ' ' +
        df['articleType'].astype(str) + ' ' +
        df['baseColour'].astype(str) + ' ' +
        df['season'].astype(str) + ' ' +
        df['usage'].astype(str)
    )

    return df

def build_model(df):
    vectorizer = TfidfVectorizer(stop_words='english')
    tfidf_matrix = vectorizer.fit_transform(df['combined_features'])
    model = NearestNeighbors(metric='cosine', algorithm='brute')
    model.fit(tfidf_matrix)
    return model, tfidf_matrix
