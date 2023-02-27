
FROM node:14.15 As builder
WORKDIR /usr/src/app
COPY . .
RUN npm install
RUN npm run build

FROM nginx:alpine
COPY --from=builder /usr/src/app/dist/webapp /usr/share/nginx/html
COPY nginx/default.conf /etc/nginx/conf.d/

EXPOSE 80
