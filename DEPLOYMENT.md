# Deploying Your Blog Application to Render

This guide provides step-by-step instructions on how to deploy your ASP.NET Core and React blog application to the [Render](https://render.com/) hosting platform.

This method uses a free PostgreSQL database for permanent data storage and Docker for deployment.

---

## Prerequisites

1.  **GitHub Account**: You need a GitHub account to host your project's code.
2.  **Render Account**: Sign up for a free account at [render.com](https://render.com).

---

## Step 1: Push Your Project to GitHub

Render deploys applications directly from a GitHub repository.

1.  **Create a new repository on GitHub**: Go to [GitHub](https://github.com/new) and create a new public or private repository. Do not initialize it with a `README` or `.gitignore` file.
2.  **Link your local project to the GitHub repository**: In your terminal, at the root of your `BLOG` project folder, run the following commands. Replace `<your-github-repo-url>` with the URL of the repository you just created.

    ```bash
    git init
    git add .
    git commit -m "Initial commit: Prepare for deployment"
    git branch -M main
    git remote add origin <your-github-repo-url>
    git push -u origin main
    ```

---

## Step 2: Create a PostgreSQL Database on Render

1.  Go to your [Render Dashboard](https://dashboard.render.com/).
2.  Click **New +** and select **PostgreSQL**.
3.  Choose a unique **Name** for your database (e.g., `blog-database`).
4.  Select a **Region** that is close to you.
5.  Ensure the **Free** plan is selected.
6.  Click **Create Database**.
7.  Wait for the database to be created. Once it's available, go to its page, scroll down to the **Connections** section, and copy the **Internal Connection String**. You will need this later.

---

## Step 3: Create a Web Service on Render

1.  Go back to your [Render Dashboard](https://dashboard.render.com/).
2.  Click **New +** and select **Web Service**.
3.  Select **Build and deploy from a Git repository** and connect your GitHub account if you haven't already.
4.  Select the GitHub repository you created in Step 1.
5.  Give your web service a unique **Name** (e.g., `blog-api`).
6.  For the **Runtime**, select **Docker**. Render will automatically detect your `Dockerfile`.
7.  Ensure the **Free** plan is selected.
8.  Click **Advanced Settings**.

---

## Step 4: Configure Environment Variables

In the **Advanced Settings** section, we need to add environment variables. These will securely store your database connection string and other secrets.

1.  Click **Add Environment Variable** for each of the following:

| Key                                 | Value                                                              | Notes                                                                 |
| ----------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `DATABASE_URL`                      | Paste the **Internal Connection String** you copied from the database. | This is how your app will connect to the PostgreSQL database.         |
| `Jwt__Key`                          | `GENERATE_A_NEW_STRONG_SECRET_KEY`                                 | **IMPORTANT**: Replace this with a long, random, and strong string. |
| `Jwt__Issuer`                       | `Blog.Api`                                                         | This is the value from your `appsettings.json`.                       |
| `Jwt__Audience`                     | `Blog.Api.Users`                                                   | This is the value from your `appsettings.json`.                       |

2.  After adding the environment variables, click **Create Web Service**.

---

## Step 5: Deploy and Run Migrations

1.  Render will automatically start building and deploying your application. You can view the progress in the **Events** or **Logs** tab.
2.  The first deployment might fail because the database schema has not been created yet. This is expected.
3.  Once the first build is complete (even if it fails), go to the **Shell** tab for your web service.
4.  In the shell, run the following command to apply the database migrations. This will create all the necessary tables in your PostgreSQL database.

    ```bash
    dotnet ef database update
    ```
5.  After the command completes successfully, go back to the **Events** tab and click **Deploy** -> **Trigger Deploy** to redeploy your application.

Your application should now be live! You can access it at the URL provided on your Render dashboard (e.g., `https://blog-api.onrender.com`). The API and the frontend are served from the same URL.
