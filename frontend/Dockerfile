# Use a stable Alpine-based Node image
FROM node:24-alpine
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .

# Fix ownership
RUN chown -R app:app /app

# Switch to non-root user
USER app

EXPOSE 5173
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]