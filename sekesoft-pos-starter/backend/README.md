# Backend

## NGINX (sample)
```
server {
  listen 80;
  server_name _;

  location /api/ {
    proxy_pass http://127.0.0.1:4000/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }

  location / {
    root /var/www/sekesoft-frontend/dist;
    try_files $uri /index.html;
  }
}
```
