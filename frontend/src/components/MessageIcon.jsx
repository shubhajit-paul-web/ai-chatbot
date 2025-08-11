const MessageIcon = ({ icon, direction }) => {
	return <div className={`w-10 flex justify-center items-center aspect-square ${direction === "left" ? "bg-green-600/80" : "bg-zinc-500"} rounded-full mb-2.5`}>{icon}</div>;
};

export default MessageIcon;
