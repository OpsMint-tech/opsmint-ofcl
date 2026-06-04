'use client'

import React from 'react'
import ChatUI from '@/app/_components/chat/ChatUi'
import { useParams } from 'next/navigation'

function Chat() {
    const { member_id } = useParams();
    const memberId = Number(member_id);
    console.log("member", memberId)
  return (
    <div className="mx-auto max-w-[1700px]">
     <ChatUI memberId={memberId} />
    </div>
  )
}

export default Chat