const Header = () => {
	return (
		<header className="flex items-center justify-center gap-2.5 fixed bg-zinc-800/50 border border-zinc-700/50 py-3.5 px-7 rounded-full backdrop-blur-md left-[50%] -translate-x-[50%] z-100">
			<div className="w-2 aspect-square bg-green-500/70 rounded-full animate-pulse"></div>
			<h1 className="text-zinc-300/75 text-base font-semibold">AI Chatbot</h1>
		</header>
	);
};

export default Header;
