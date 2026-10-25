import { ChatHeader } from "@/components/chat/chat-header";
import { ChatInput } from "@/components/chat/chat-input";
import { ChatMessages } from "@/components/chat/chat-messages";
import { MediaRoom } from "@/components/media-room";
import { getChannel, getCurrentProfile,getGeneralServer, getMember } from "@/lib/query";
import { cn } from "@/lib/utils";
import { auth } from "@clerk/nextjs/server";
import { ChannelType } from "@/generated/prisma/browser";
import { redirect } from "next/navigation";


interface ChannelIdPageProps {
	params: Promise<{
		serverId: string;
		channelId: string;
	}>;
}

export default async function ChannelIdPage(props: ChannelIdPageProps) {
    const params = await props.params;
    const profile = await getCurrentProfile();
    if (!profile) {
		return (await auth()).redirectToSignIn();
	}


    const channel = await getChannel(params.channelId);
    const member = await getMember(params.serverId, profile.id);

    if (!channel || !member) {
		return redirect("/");
	}
    return (
		<div
			className={cn(
				"bg-white dark:bg-[#313338] flex flex-col h-full",
				(channel.type === ChannelType.VIDEO || channel.type === ChannelType.AUDIO) && "overflow-hidden"
			)}
		>
			<ChatHeader name={channel?.name} serverId={channel?.serverId} type="channel" />
			{channel.type === ChannelType.TEXT && (
				<>
					<ChatMessages
						chatId={channel.id}
						member={member}
						name={channel.name}
						type="channel"
						apiUrl="/api/messages"
						socketUrl="/api/socket/messages"
						socketQuery={{
							channelId: channel.id,
							serverId: channel.serverId,
						}}
						paramKey="channelId"
						paramValue={channel.id}
					/>
					<ChatInput
						name={channel.name}
						type="channel"
						apiUrl="/api/socket/messages"
						query={{
							channelId: channel.id,
							serverId: channel.serverId,
						}}
					/>
				</>
			)}
			{channel.type === ChannelType.AUDIO && (
				<MediaRoom chatId={channel.id} serverId={params.serverId} video={false} audio={true} />
			)}
			{channel.type === ChannelType.VIDEO && (
				<MediaRoom chatId={channel.id} serverId={params.serverId} video={true} audio={true} />
			)}
		</div>
	);
}
