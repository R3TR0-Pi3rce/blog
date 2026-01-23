# Stage 1: Build the frontend
FROM node:20 AS frontend-build
WORKDIR /app/frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Stage 2: Build and publish the backend
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS backend-build
WORKDIR /app

# Copy backend solution and project files
COPY backend/BLOG.sln .
COPY backend/Blog.Api/ ./backend/Blog.Api/

# Restore backend dependencies
RUN dotnet restore BLOG.sln

# Copy the built frontend assets from the frontend-build stage
COPY --from=frontend-build /app/frontend/dist /app/backend/Blog.Api/wwwroot

# Publish the backend app
WORKDIR /app/backend/Blog.Api
RUN dotnet publish -c release -o /out

# Final stage: Create the production image
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=backend-build /out .
ENTRYPOINT ["dotnet", "Blog.Api.dll"]