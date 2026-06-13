import React, { useEffect, useRef, useContext, useState } from 'react'
import assets from '../assets/assets'
import { formatMessageTime } from '../lib/utils'
import { ChatContext } from '../../context/ChatContext'
import { AuthContext } from '../../context/AuthContext'
import toast from 'react-hot-toast'

const ChatContainer = () => {

  const { messages, selectedUser, setSelectedUser, sendMessage, getMessages } = useContext(ChatContext)
  const { authUser, onlineUsers } = useContext(AuthContext)

  const scrollEnd = useRef()
  const [input, setInput] = useState('')

  // ✅ Send text message
  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (input.trim() === "") return

    await sendMessage({ text: input.trim() }) // ✅ FIXED (text not Text)
    setInput("")
  }

  // ✅ Send image
  const handleSendImage = async (e) => {
    const file = e.target.files[0]

    if (!file || !file.type.startsWith("image/")) {
      toast.error("Select an image file")
      return
    }

    const reader = new FileReader()

    reader.onloadend = async () => {
      await sendMessage({ image: reader.result })
      e.target.value = ""
    }

    reader.readAsDataURL(file)
  }

  // ✅ Load messages when user selected
  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id)
    }
  }, [selectedUser])

  // ✅ Auto scroll
  useEffect(() => {
    scrollEnd.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  return selectedUser ? (
    <div className='h-full flex flex-col'>

      {/* Header */}
      <div className='flex items-center gap-3 py-3 px-4 border-b border-stone-500'>
        <img
          src={selectedUser.profilePic || assets.avatar_icon}
          className='w-8 rounded-full'
          alt=""
        />

        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          {selectedUser.fullName}

          {/* ✅ Online indicator */}
          {onlineUsers.includes(selectedUser._id) && (
            <span className='w-2 h-2 rounded-full bg-green-500'></span>
          )}
        </p>

        <img
          onClick={() => setSelectedUser(null)}
          src={assets.arrow_icon}
          alt=""
          className='md:hidden max-w-7 cursor-pointer'
        />
      </div>

      {/* Messages */}
      <div className='flex flex-col flex-1 overflow-y-scroll p-4'>

        {messages.map((msg, index) => {

          const isMe = msg.senderId === authUser._id // ✅ FIXED

          return (
            <div
              key={index}
              className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
            >

              {/* Other user avatar */}
              {!isMe && (
                <img
                  src={selectedUser.profilePic || assets.avatar_icon}
                  alt=""
                  className='w-7 rounded-full'
                />
              )}

              {/* Message content */}
              {msg.image ? (
                <img
                  src={msg.image}
                  alt=""
                  className='max-w-[200px] rounded-lg'
                />
              ) : (
                <p
                  className={`p-2 max-w-[220px] text-sm rounded-lg mb-2 break-all text-white
                  ${isMe ? 'bg-violet-500 rounded-br-none' : 'bg-gray-600 rounded-bl-none'}`}
                >
                  {msg.text}
                </p>
              )}

              {/* My avatar */}
              {isMe && (
                <img
                  src={authUser?.profilePic || assets.avatar_icon}
                  alt=""
                  className='w-7 rounded-full'
                />
              )}

              {/* Time */}
              <p className='text-gray-400 text-xs self-end'>
                {formatMessageTime(msg.createdAt)}
              </p>

            </div>
          )
        })}

        <div ref={scrollEnd}></div>
      </div>

      {/* Input */}
      <div className='flex items-center gap-3 p-3 border-t border-stone-500'>

        <div className='flex-1 flex items-center bg-gray-100/10 px-3 rounded-full'>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage(e)}
            type="text"
            placeholder='Send a message'
            className='flex-1 text-sm p-3 bg-transparent outline-none text-white placeholder-gray-400'
          />

          <input
            onChange={handleSendImage}
            type="file"
            id='image'
            accept='image/png, image/jpeg'
            hidden
          />

          <label htmlFor="image">
            <img
              src={assets.gallery_icon}
              alt=""
              className='w-5 mr-2 cursor-pointer'
            />
          </label>
        </div>

        <img
          onClick={handleSendMessage}
          src={assets.send_button}
          alt=""
          className='w-7 cursor-pointer'
        />
      </div>

    </div>

  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 h-full'>
      <img src={assets.logo_icon} alt="" className='max-w-16' />
      <p className='text-lg font-medium text-white'>
        Chat anytime, anywhere
      </p>
    </div>
  )
}

export default ChatContainer