require("dotenv").config();
const app = require("./src/app");
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/services/ai.service");

const httpServer = createServer(app);
const io = new Server(httpServer, {
	cors: {
		origin: "http://localhost:5173",
	},
});

io.on("connection", (socket) => {
	console.log("User is connected");

	socket.on("disconnect", () => {
		console.log("User is disconnected");
	});

	socket.on("user-message", async (message) => {
		const response = await generateResponse(message);

		socket.emit("ai-message-response", response);
	});
});

httpServer.listen(3000, () => {
	console.log("Server is listening on port 3000");
});
