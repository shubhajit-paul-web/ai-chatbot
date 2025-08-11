import MessageIcon from "./MessageIcon";
import rehypeHighlight from "rehype-highlight";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

const Message = ({ icon, data = "Message", direction, className }) => {
	const messagePosition = direction === "left" ? "justify-start" : "justify-end";
	console.log(data);
	
	return (
		<div className={`flex ${messagePosition}`}>
			<div className="w-fit max-w-[60vw] mb-4 flex flex-col items-end">
				<div className={`w-full flex ${messagePosition}`}>
					<MessageIcon icon={icon} direction={direction} />
				</div>
				<div className={`w-full h-fit bg-zinc-700/55 text-zinc-300 py-4 px-6  rounded-xl prose prose-invert max-w-none ${direction === "right" ? "rounded-tr-none rounded-br-2xl" : "rounded-tl-none rounded-bl-2xl  leading-relaxed overflow-x-auto"} ${className}`}>
					<Markdown rehypePlugins={[rehypeHighlight, remarkGfm]}>
						{typeof(data) === "object" ? data.message : data}
					</Markdown>

					{data.timestamp && <p className="text-sm text-right">
						{data.timestamp}
					</p>}
				</div>
			</div>
		</div>
	);
};

export default Message;
