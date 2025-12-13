from flask import Flask, render_template, json
import os

app = Flask(__name__)

@app.route('/')
def index():
    # Load data from the root directory
    filename = os.path.join(os.path.dirname(__file__), 'data.json')
    try:
        with open(filename) as f:
            data = json.load(f)
    except FileNotFoundError:
        data = []
        print("Error: data.json not found.")

    return render_template('index.html', elements=data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
