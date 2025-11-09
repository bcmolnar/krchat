import { useState } from "preact/hooks";
import { TextInputAndButton } from "./TextInputAndButton";
import './RightPane.less'
import { chatService, ConversationDto } from "./ChatService";
import { MessageCard } from "./MessageCard";
import { IconButton } from "./IconButton";

export function RightPane( { conversation, onBack }: { conversation?: ConversationDto, onBack:(value) => void } )
{
let [ message, setMessage ] = useState( "" );
return <div class="RightPane">
    { !!conversation && 
    <>
        <div class="conversation-header">
            <span>
                <IconButton icon="arrow_back" text="Back" onClick={ onBack }/>
            </span>

            <h2>{ conversation.name }</h2>
        </div>
        <div class="messages">
            { conversation.lastMessages.map( x =>
            <MessageCard key={ x.timeStamp } message={ x }
            own={ x.senderId === chatService.inbox.user.id } />
            )}
        </div>
        <TextInputAndButton
            value={ message }
            onChange={ setMessage }
            onClick={ () =>
                {
                chatService.send( { type: "message", channelId: conversation.channelId, referenceTo: 0, contentType:
                0, content: message } );
                setMessage( "" );
                }
            }
            buttonContent="Send"
            placeholder="Write a message..."
            icon="send"
        />
    </> 
    }
    </div>
}