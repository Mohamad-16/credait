# FROM nginx:alpine
# COPY dist/. /usr/share/nginx/html
# EXPOSE 80

FROM nginx:alpine
COPY nginx/default.conf /etc/nginx/conf.d/
COPY dist/webapp /usr/share/nginx/html
EXPOSE 80
