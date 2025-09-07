from flask import Flask, render_template_string, request, send_from_directory
import os

app = Flask(__name__)

# HTML for the registration form
registration_form_html = '''
<!DOCTYPE html>
<html>
<head>
    <title>Register</title>
    <!-- Favicon link -->
    <link rel="icon" href="/favicon.ico">
</head>
<body>
    <h2>Registration Form</h2>
    <form method="POST" action="/register">
        <label>Username:</label><br>
        <input type="text" name="username" required><br><br>

        <label>Password:</label><br>
        <input type="password" name="password" required><br><br>
        
        <input type="submit" value="Register">
    </form>
</body>
</html>
'''

@app.route('/')
def home():
    return "Hello, Flask is running!"

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        # Get form data
        username = request.form.get('username')
        password = request.form.get('password')

        # For now, just display submitted data
        return f"Registered with: Username={username}, Password={password}"

    return render_template_string(registration_form_html)

# ✅ Favicon endpoint
@app.route('/favicon.ico')
def favicon():
    return send_from_directory(
        os.path.join(app.root_path, 'static'),
        'favicon.ico',
        mimetype='image/vnd.microsoft.icon'
    )

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)
