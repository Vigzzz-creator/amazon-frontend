import { Link, useRouteError, isRouteErrorResponse } from "react-router-dom";

function ErrorPage() {
  const error = useRouteError();

  let title = "Something went wrong";
  let message = "An unexpected error occurred. Please try again.";

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      title = "Page Not Found (404)";
      message = "The page you are looking for doesn't exist or was moved.";
    } else {
      title = `Error ${error.status}`;
      message = error.statusText || message;
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-6 text-center">
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-2 text-gray-600">{message}</p>

      <Link
        to="/"
        className="mt-6 rounded-full bg-[#ffd814] px-6 py-2 font-medium hover:bg-[#f7ca00]"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default ErrorPage;