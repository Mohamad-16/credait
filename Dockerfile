FROM node:10.21.0 as builder
RUN mkdir -p /usr/src/app
WORKDIR /usr/src/app
COPY . /usr/src/app
RUN npm i
RUN npm run build

FROM nginx:alpine
COPY nginx/default.conf /etc/nginx/conf.d/
COPY --from=builder /usr/src/app/dist/webapp /usr/share/nginx/html

