FROM eclipse-temurin:26-jdk AS build

WORKDIR /app

# Copy Maven wrapper files
COPY .mvn .mvn
COPY mvnw .
COPY pom.xml .

# Give execute permission to mvnw
RUN chmod +x mvnw

# Copy source code
COPY src ./src

# Build the application
RUN ./mvnw clean package -DskipTests

# Run stage
FROM eclipse-temurin:26-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]