import SwaggerUi from "@/components/swagger-ui";

export default function ApiDocsPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-4 text-2xl font-bold">Assignment Log Book API Docs</h1>
        <SwaggerUi />
      </div>
    </main>
  );
}
