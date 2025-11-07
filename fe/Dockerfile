# -------- STAGE 1: Build Vite App --------
    FROM node:20-alpine AS build

    # Tạo thư mục làm việc
    WORKDIR /app
    
    # Copy file khai báo dependencies trước để tận dụng cache
    COPY package*.json ./
    
    # Cài đặt dependencies
    RUN npm install
    
    # Copy toàn bộ source code vào container
    COPY . .
    
    # Build dự án Vite (kết quả sẽ nằm trong /app/dist)
    RUN npm run build
    
    
    # -------- STAGE 2: Serve bằng Nginx --------
    FROM nginx:alpine
    
    # Copy file cấu hình nginx (nếu bạn có file riêng)
    COPY default.conf /etc/nginx/conf.d/default.conf
    
    # Copy toàn bộ file build từ stage trước sang thư mục web của nginx
    COPY --from=build /app/dist /usr/share/nginx/html
    
    # Expose cổng 80 để truy cập
    EXPOSE 80
    
    # Lệnh khởi động Nginx
    CMD ["nginx", "-g", "daemon off;"]
    