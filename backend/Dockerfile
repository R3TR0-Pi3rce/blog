# Use the official .NET SDK image to build the application
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /app

# Copy the solution file and restore dependencies
COPY backend/BLOG.sln .
COPY backend/Blog.Api/ ./backend/Blog.Api/
RUN dotnet restore BLOG.sln

# Copy the rest of the application files
COPY backend/ ./backend/
WORKDIR /app/backend/Blog.Api
RUN dotnet publish -c release -o /out --no-restore

# Use the official ASP.NET Core runtime image to run the application
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY --from=build /out .
ENTRYPOINT ["dotnet", "Blog.Api.dll"]