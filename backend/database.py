import psycopg2

connection = psycopg2.connect(
    host="postgres",
    port=5432,
    database="portfolio_db",
    user="postgres",
    password="raju1999"
)

cursor = connection.cursor()