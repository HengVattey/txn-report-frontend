# Stage 1: Build Angular app
FROM node:22.2.0 AS builder
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build --configuration production


# Stage 2: Serve with Nginx
FROM nginx:stable-alpine
COPY --from=builder /app/dist/transaction-report /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
