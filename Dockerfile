FROM node:20-alpine

WORKDIR /app

# backend
COPY ./backend/package*.json ./backend/
RUN cd backend && npm install

# frontend
COPY /frontend/package*.json ./frontend/
RUN cd frontend && npm install

# copy toàn bộ code (bỏ qua file/thư mục trong .dockerignore)
COPY . .

# Build React (Tạo ra thư mục client/dist)
RUN cd frontend && npm run build

EXPOSE 3000

CMD ["node", "backend/server.js"]