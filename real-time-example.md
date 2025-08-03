# real-time-example of openAPI

## Example

Here you can see the openAPI without tags or components.schmas

    openapi: 3.0.3
    info:
      title: User Management API
      version: 1.0.0
      description: Example endpoint showcasing parameters, requestBody, and responses.

    paths:
      /users/{id}:
        post:
          summary: Create or update a user by ID
          description: |
            Creates a new user or updates an existing user with the given ID.
            Demonstrates path, query, header, and cookie parameters, plus request & response bodies.
          parameters:
            # Path parameter
            - name: id
              in: path
              description: Unique identifier for the user
              required: true
              schema:
                type: integer

        # Query parameter
        - name: notify
          in: query
          description: Whether to send a welcome email
          required: false
          schema:
            type: boolean

        # Header parameter
        - name: X-Request-ID
          in: header
          description: Optional request ID for tracing
          required: false
          schema:
            type: string

        # Cookie parameter
        - name: session_id
          in: cookie
          description: Session identifier for authentication
          required: false
          schema:
            type: string

      requestBody:
        description: User data to create or update
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                name:
                  type: string
                  description: Full name of the user
                email:
                  type: string
                  format: email
                  description: Email address
                age:
                  type: integer
                  description: Age of the user
              required:
                - name
                - email
            example:
              name: Jane Doe
              email: jane.doe@example.com
              age: 28

      responses:
        '201':
          description: User created successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  id:
                    type: integer
                  name:
                    type: string
                  email:
                    type: string
                example:
                  id: 101
                  name: Jane Doe
                  email: jane.doe@example.com

        '400':
          description: Invalid input data
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    type: string
                example:
                  error: Invalid email format

        '404':
          description: User not found
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    type: string
                example:
                  error: User with ID 99 not found

        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                type: object
                properties:
                  error:
                    type: string
                example:
                  error: Unexpected error occurred

## Example-2

Here you can see the tags and components.schemas

    openapi: 3.0.3
    info:
      title: User Management API
      version: 1.0.0
      description: Example API demonstrating parameters, requestBody, responses, tags, and components.

    tags:
      - name: Users
        description: Operations related to user management

    paths:
      /users/{id}:
        post:
          tags:
            - Users
          summary: Create or update a user by ID
          description: |
            Creates a new user or updates an existing user with the given ID.
            Demonstrates path, query, header, and cookie parameters, plus request & response bodies.
          parameters:
            # Path parameter
            - name: id
              in: path
              description: Unique identifier for the user
              required: true
              schema:
                type: integer

        # Query parameter
        - name: notify
          in: query
          description: Whether to send a welcome email
          required: false
          schema:
            type: boolean

        # Header parameter
        - name: X-Request-ID
          in: header
          description: Optional request ID for tracing
          required: false
          schema:
            type: string

        # Cookie parameter
        - name: session_id
          in: cookie
          description: Session identifier for authentication
          required: false
          schema:
            type: string

      requestBody:
        description: User data to create or update
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/UserInput'
            example:
              name: Jane Doe
              email: jane.doe@example.com
              age: 28

      responses:
        '201':
          description: User created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/User'
              example:
                id: 101
                name: Jane Doe
                email: jane.doe@example.com

        '400':
          $ref: '#/components/responses/BadRequest'

        '404':
          $ref: '#/components/responses/NotFound'

        '500':
          $ref: '#/components/responses/InternalError'

    components:
      schemas:
        UserInput:
          type: object
          properties:
            name:
              type: string
              description: Full name of the user
            email:
              type: string
              format: email
              description: Email address
            age:
              type: integer
              description: Age of the user
          required:
            - name
        - email

    User:
      type: object
      properties:
        id:
          type: integer
        name:
          type: string
        email:
          type: string

    Error:
      type: object
      properties:
        error:
          type: string

    responses:
      BadRequest:
        description: Invalid input data
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/Error'
            example:
              error: Invalid email format

    NotFound:
      description: User not found
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            error: User with ID 99 not found

    InternalError:
      description: Internal server error
      content:
        application/json:
          schema:
            $ref: '#/components/schemas/Error'
          example:
            error: Unexpected error occurred
