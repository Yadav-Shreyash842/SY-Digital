const Meeting = require("../models/Meeting");
const Message = require("../models/Message");
const Payment = require("../models/Payment");
const Project = require("../models/Project");
const ProjectRequest = require("../models/ProjectRequest");
const ApiError = require("../utils/ApiError");
const { emitToAdmins } = require("../socket/socketEmitter");

const getClientMeetings = async (email) => {
    return await Meeting.find({ email })
        .populate("service", "title")
        .sort({ meetingDate: -1 });
};

const getClientMessages = async (email) => {
    return await Message.find({ email })
        .populate("service", "title")
        .sort({ createdAt: -1 });
};

const sendClientMessage = async (user, { subject, message, service }) => {
    if (!subject || !message) {
        throw new ApiError(400, "Subject and message are required");
    }

    const newMessage = await Message.create({
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        subject,
        message,
        service: service || undefined,
        status: "unread",
    });

    await newMessage.populate("service", "title");

    try {
        emitToAdmins("newMessage", { message: newMessage });
    } catch (err) {
        // socket is best-effort
    }

    return newMessage;
};

const replyClientMessage = async (messageId, userEmail, text) => {
    if (!text || !text.trim()) {
        throw new ApiError(400, "Reply text is required");
    }

    const message = await Message.findById(messageId);

    if (!message) {
        throw new ApiError(404, "Message not found");
    }

    if (message.email !== userEmail) {
        throw new ApiError(403, "You can only reply to your own messages");
    }

    message.clientReplies.push({ text: text.trim() });
    message.status = "unread";
    await message.save();
    await message.populate("service", "title");

    try {
        emitToAdmins("clientReplied", { message });
    } catch (err) {
        // socket is best-effort
    }

    return message;
};

const getClientPayments = async (clientEmail) => {
    return await Payment.find({ clientEmail })
        .populate("meeting", "meetingDate meetingTime")
        .sort({ createdAt: -1 });
};

const getClientProjects = async (user) => {
    const fullName = `${user.firstName} ${user.lastName}`;
    return await Project.find({
        $or: [
            { clientName: fullName },
            { clientName: user.email },
        ],
    }).sort({ createdAt: -1 });
};

const getClientDashboardData = async (user) => {
    const email = user.email;
    const fullName = `${user.firstName} ${user.lastName}`;

    const [meetings, messages, payments, projects, projectRequests] = await Promise.all([
        Meeting.find({ email }).populate("service", "title").sort({ meetingDate: -1 }),
        Message.find({ email }).populate("service", "title").sort({ createdAt: -1 }),
        Payment.find({ clientEmail: email }).populate("meeting", "meetingDate meetingTime").sort({ createdAt: -1 }),
        Project.find({ $or: [{ clientName: fullName }, { clientName: email }] }).sort({ createdAt: -1 }),
        ProjectRequest.find({ clientEmail: email }).populate("projectId", "title status slug").sort({ createdAt: -1 }),
    ]);

    return {
        meetings,
        messages,
        payments,
        projects,
        projectRequests,
    };
};

const getClientProjectRequests = async (clientEmail) => {
    return await ProjectRequest.find({ clientEmail })
        .populate("projectId", "title status slug")
        .sort({ createdAt: -1 });
};

const createClientProjectRequest = async (user, data) => {
    const { title, description, category, budget, timeline } = data;

    if (!title || !description || !category) {
        throw new ApiError(400, "Title, description, and category are required");
    }

    const projectRequest = await ProjectRequest.create({
        clientName: `${user.firstName} ${user.lastName}`,
        clientEmail: user.email,
        title,
        description,
        category,
        budget: budget || 0,
        timeline: timeline || "",
    });

    try {
        emitToAdmins("newProjectRequest", { request: projectRequest });
    } catch (err) {
        // socket is best-effort
    }

    return projectRequest;
};

module.exports = {
    getClientMeetings,
    getClientMessages,
    sendClientMessage,
    replyClientMessage,
    getClientPayments,
    getClientProjects,
    getClientDashboardData,
    getClientProjectRequests,
    createClientProjectRequest,
};
