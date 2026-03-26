# Web Harmonium Demo

A keyboard-playable harmonium demo built with plain HTML, CSS, and JavaScript.

## Features

- Keyboard keys mapped to notes:
  - `1 2 3 4 5 6 7 8 9`
  - `Q W E R T U I O P [ ]`
- Harmonium-style synthesized tone (layered oscillators + envelope + filtering)
- Reverb toggle (`ON/OFF`)
- Auto Play mode (built-in calming melody)
- Visual key highlights while notes are playing

## Run Locally

Since this is a static site, you can open `index.html` directly, but serving it through a local server is better:

```bash
cd /home/abdulmoiz/Desktop/HADI-Testing/Web-Harmonium-demo
python3 -m http.server 8080
```

Then open:

`http://localhost:8080`

## How To Use

1. Click **Start Audio** (browser requires user interaction before sound starts).
2. Play with your keyboard keys.
3. Use **Reverb: ON/OFF** button.
4. Use **Auto Play: ON/OFF** for built-in melody.

## Deploy on AWS EC2 (Ubuntu + Nginx)

### 1) Connect to your EC2

```bash
ssh -i /path/to/your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

### 2) Install Nginx

```bash
sudo apt update
sudo apt install -y nginx
```

### 3) Copy project to EC2

From your local machine:

```bash
scp -i /path/to/your-key.pem -r /home/abdulmoiz/Desktop/HADI-Testing/Web-Harmonium-demo/* ubuntu@YOUR_EC2_PUBLIC_IP:/tmp/web-harmonium/
```

### 4) Move files to web root

On EC2:

```bash
sudo mkdir -p /var/www/web-harmonium
sudo cp -r /tmp/web-harmonium/* /var/www/web-harmonium/
```

### 5) Configure Nginx site

```bash
sudo tee /etc/nginx/sites-available/web-harmonium > /dev/null <<'EOF'
server {
    listen 80;
    server_name _;

    root /var/www/web-harmonium;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }
}
EOF
```

Enable it:

```bash
sudo ln -sf /etc/nginx/sites-available/web-harmonium /etc/nginx/sites-enabled/web-harmonium
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx
sudo systemctl enable nginx
```

### 6) Allow HTTP in AWS Security Group

In AWS console:
- EC2 > Instance > Security > Security Groups
- Add inbound rule:
  - Type: `HTTP`
  - Port: `80`
  - Source: `0.0.0.0/0` (or your restricted IP range)

Now open:

`http://YOUR_EC2_PUBLIC_IP`

## Notes

- Audio quality can vary slightly by browser and device.
- For HTTPS + custom domain, you can add Certbot/Nginx SSL later.
