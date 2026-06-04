import React from 'react'
import ChatUI from '../_components/chat/ChatUi'

function Chat() {
  return (
    <div className="mx-auto max-w-[1700px]">
      <ChatUI memberId={0} />
    </div>
  )
}

export default Chat