# Angular Pipes Demo with REST API

This project demonstrates Angular pipes with real REST API calls using json-server.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the API Server
```bash
npm run api
```
This will start json-server on `http://localhost:3000`

### 3. Start the Angular App
```bash
npm start
```
This will start Angular on `http://localhost:4200`

### 4. Start Both Together (Recommended)
```bash
npm run dev
```
This runs both the API server and Angular app concurrently.

## 📊 API Endpoints

The json-server provides the following endpoints:

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `GET /posts` - Get all posts
- `GET /posts?authorId=:id` - Get posts by author
- `GET /comments?postId=:id` - Get comments for a post
- `GET /users?q=:query` - Search users

## 🎯 Async Pipe Demo Features

### Real-world Examples:
- **Loading States**: Shows loading indicators during API calls
- **User Management**: Display users with roles and status
- **Post System**: Show blog posts with tags and metadata
- **Search Functionality**: Real-time search with debouncing
- **Error Handling**: Proper error states and recovery
- **Real-time Data**: Live updates every 2 seconds
- **Slow API Simulation**: 3-second delay to show loading states

### Key Learning Points:
- How async pipe handles HTTP observables
- Loading state management
- Error handling with observables
- Search with debouncing
- Real-time data updates
- Memory leak prevention (auto-unsubscribe)

## 🛠️ Development

### API Server Commands:
```bash
# Start API server only
npm run api

# Start with custom port
json-server --watch db.json --port 3001
```

### Angular Commands:
```bash
# Start Angular dev server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 📁 Project Structure

```
src/
├── app/
│   ├── pipes/                    # Pipes demo components
│   │   ├── built-in-pipes/      # Built-in pipe examples
│   │   │   └── async-pipe/      # REST API async demo
│   │   ├── custom-pipes/        # Custom pipe implementations
│   │   └── ...
│   └── services/
│       └── api.service.ts       # HTTP service for API calls
├── db.json                      # Sample data for json-server
└── ...
```

## 🔧 Configuration

### API Service Configuration
The `ApiService` is configured to use `http://localhost:3000` by default. To change the API URL, update the `baseUrl` in `src/app/services/api.service.ts`.

### Sample Data
The `db.json` file contains sample data for:
- Users with different roles (admin, user, moderator)
- Blog posts with tags and metadata
- Comments linked to posts
- Realistic timestamps and relationships

## 🎨 Features Demonstrated

1. **Async Pipe with HTTP**: Real API calls showing loading states
2. **Error Handling**: Graceful error handling and user feedback
3. **Search with Debouncing**: Efficient search with 300ms debounce
4. **Real-time Updates**: Live data updates every 2 seconds
5. **Loading States**: Visual feedback during API operations
6. **Data Transformation**: Using pipes to format API responses

## 🚨 Troubleshooting

### Common Issues:

1. **API Server Not Starting**
   - Ensure port 3000 is available
   - Check if json-server is installed: `npm list json-server`

2. **CORS Issues**
   - json-server handles CORS automatically
   - If issues persist, check browser console

3. **Data Not Loading**
   - Verify API server is running on port 3000
   - Check browser network tab for failed requests

### Debug Commands:
```bash
# Check if API is responding
curl http://localhost:3000/users

# Check Angular app
curl http://localhost:4200
```

## 📚 Learning Resources

- [Angular Async Pipe Documentation](https://angular.io/api/common/AsyncPipe)
- [RxJS Operators](https://rxjs.dev/guide/operators)
- [json-server Documentation](https://github.com/typicode/json-server)
- [Angular HTTP Client](https://angular.io/guide/http)

## 🎯 Next Steps

1. Try modifying the API endpoints
2. Add new data to `db.json`
3. Create additional custom pipes
4. Implement CRUD operations
5. Add authentication to the API

Happy coding! 🚀
