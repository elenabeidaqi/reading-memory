const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Reading Memory API",
      version: "1.0.0",
      description: "API for quotes, books, and stories",
    },
    servers: [{ url: "http://localhost:3001" }],
    components: {
      schemas: {
        Quote: {
          type: "object",
          properties: {
            _id: { type: "string" },
            text: { type: "string" },
            theme: { type: "string" },
            book: { $ref: "#/components/schemas/Book" },
          },
        },
        Book: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            author: { type: "string" },
          },
        },
        Story: {
          type: "object",
          properties: {
            _id: { type: "string" },
            text: { type: "string" },
            book: { type: "string" },
          },
        },
      },
    },
    paths: {
      "/quotes": {
        post: {
          tags: ["Quotes"],
          summary: "Create a quote",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["text", "title", "author", "theme"],
                  properties: {
                    text: { type: "string" },
                    title: { type: "string" },
                    author: { type: "string" },
                    theme: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Quote created successfully" },
            400: { description: "Missing required fields" },
            500: { description: "Server error" },
          },
        },
        get: {
          tags: ["Quotes"],
          summary: "List quotes",
          parameters: [
            {
              name: "q",
              in: "query",
              schema: { type: "string" },
              description: "Search in quote text",
            },
            {
              name: "theme",
              in: "query",
              schema: { type: "string" },
              description: "Filter by theme",
            },
          ],
          responses: {
            200: { description: "List of quotes" },
            500: { description: "Server error" },
          },
        },
      },
      "/quotes/{id}": {
        patch: {
          tags: ["Quotes"],
          summary: "Update a quote",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["text", "theme"],
                  properties: {
                    text: { type: "string" },
                    theme: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            200: { description: "Quote updated" },
            400: { description: "text and theme are required" },
            404: { description: "Quote not found" },
            500: { description: "Server error" },
          },
        },
        delete: {
          tags: ["Quotes"],
          summary: "Delete a quote",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Quote deleted successfully" },
            404: { description: "Quote not found" },
            500: { description: "Server error" },
          },
        },
      },
      "/books/{id}": {
        get: {
          tags: ["Books"],
          summary: "Get a book with its quotes and stories",
          parameters: [
            {
              name: "id",
              in: "path",
              required: true,
              schema: { type: "string" },
            },
          ],
          responses: {
            200: { description: "Book, quotes, and stories" },
            404: { description: "Book not found" },
            500: { description: "Server error" },
          },
        },
      },
      "/stories": {
        post: {
          tags: ["Stories"],
          summary: "Create a story",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["text", "title", "author"],
                  properties: {
                    text: { type: "string" },
                    title: { type: "string" },
                    author: { type: "string" },
                  },
                },
              },
            },
          },
          responses: {
            201: { description: "Story created successfully" },
            400: { description: "Missing required fields" },
            500: { description: "Server error" },
          },
        },
      },
    },
  },
  apis: [],
};

module.exports = swaggerJsdoc(options);