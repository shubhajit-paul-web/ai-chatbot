import { useForm } from "react-hook-form";

const PromptInput = ({ handleSetUserMessages, loading }) => {
	const { register, handleSubmit, reset } = useForm();

	function onSubmit(data) {
		handleSetUserMessages(data.message); // Call the function to set user messages
		reset();
	}

	return (
		<form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-3 text-zinc-200">
			<input {...register("message", { required: true })} className="w-full text-lg bg-zinc-800 h-full px-5 rounded-xl outline-0 focus:bg-zinc-700/70" type="text" placeholder="Type a message..." />
			<button className="font-semibold text-lg text-zinc-50 bg-orange-500/70 py-3.5 px-12 cursor-pointer rounded-xl transition-all hover:opacity-80" disabled={loading}>Send</button>
		</form>
	);
};

export default PromptInput;
