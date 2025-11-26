import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mic, MicOff, Video, VideoOff, Phone, MessageSquare, Users, Settings, MoreVertical, X } from "lucide-react"
import { useMeeting } from "@/hooks/etc/use-meeting"
import { DiscussionForm } from "./form/global/discussion-form"
import RemoteVideo from "./video/remote-video"

export default function MeetingPage({ lessonId }: { lessonId: string }) {
  const [isOpenDiscussion, setIsOpenDiscussion] = useState<boolean>(false)
  const [showMobileSidebar, setShowMobileSidebar] = useState<boolean>(false)

  const { peers, me, onChangeMic, userVideo, onChangeVideo } = useMeeting({
    lessonId: lessonId as string,
  })

  const totalParticipants = peers.length + 1

  const getGridCols = (count: number) => {
    if (count === 1) return "grid-cols-1"
    if (count === 2) return "grid-cols-1 sm:grid-cols-2"
    if (count <= 4) return "grid-cols-2"
    if (count <= 6) return "grid-cols-2 md:grid-cols-3"
    if (count <= 9) return "grid-cols-2 md:grid-cols-3 lg:grid-cols-3"
    return "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-white border-b px-2 sm:px-4 py-2 sm:py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <h1 className="text-sm sm:text-lg font-semibold truncate">Meeting Room</h1>
          <Badge variant="secondary" className="flex items-center gap-1 text-xs">
            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">{totalParticipants} peserta</span>
            <span className="sm:hidden">{totalParticipants}</span>
          </Badge>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-9 sm:w-9">
            <Settings className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 sm:h-9 sm:w-9">
            <MoreVertical className="w-3 h-3 sm:w-4 sm:h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 sm:p-4">
          {totalParticipants > 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className={`grid ${getGridCols(totalParticipants)} gap-2 sm:gap-4 w-full max-w-7xl`}>
                <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative group">
                  {/* <MeVideo isMuted={me?.isMuted as boolean} isVideoOn={me?.isVideoOn as boolean} /> */}
                  <video
                    ref={userVideo}
                    muted
                    autoPlay
                    playsInline
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs sm:text-sm px-2 py-1 rounded-full flex items-center gap-1 sm:gap-2">
                    <span>You</span>
                    {me?.isHost && (
                      <Badge variant="secondary" className="text-xs bg-blue-600 text-white px-1">
                        Host
                      </Badge>
                    )}
                  </div>
                  {me?.isMuted && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white p-1 sm:p-2 rounded-full">
                      <MicOff className="w-3 h-3 sm:w-4 sm:h-4" />
                    </div>
                  )}
                </div>

                {peers.map((peerData, index) => (
                  <div key={index} className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative group">
                    <RemoteVideo
                      peer={peerData.peer}
                      userName={peerData.userName}
                      isMuted={peerData.isMuted}
                      isVideoOn={peerData.isVideoOn}
                    />
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs sm:text-sm px-2 py-1 rounded-full flex items-center gap-1 sm:gap-2">
                      <span className="truncate max-w-20 sm:max-w-none">{peerData.userName}</span>
                      {peerData.isHost && (
                        <Badge variant="secondary" className="text-xs bg-blue-600 text-white px-1">
                          Host
                        </Badge>
                      )}
                    </div>
                    {peerData.isMuted && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white p-1 sm:p-2 rounded-full">
                        <MicOff className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    )}
                    {!peerData.isVideoOn && (
                      <div className="absolute top-2 left-2 bg-gray-600 text-white p-1 sm:p-2 rounded-full">
                        <VideoOff className="w-3 h-3 sm:w-4 sm:h-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center text-gray-400 px-4">
                <Users className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg sm:text-xl font-medium mb-2">Belum ada peserta lain yang bergabung</p>
                <p className="text-sm">Bagikan link meeting untuk mengundang peserta</p>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Sidebar */}
        <div className="w-80 bg-white border-l flex-col shrink-0 hidden lg:flex">
          <div className="flex-1 p-4 overflow-hidden">
            <div className="h-full flex flex-col">
              <h3 className="font-semibold mb-3 flex items-center gap-2 text-gray-800">
                <Users className="w-4 h-4" />
                Peserta ({totalParticipants})
              </h3>
              <div className="flex-1 overflow-y-auto space-y-2 pr-2">
                {/* Me in participants list */}
                <div className="flex items-center gap-3 p-3 rounded-lg border border-green-200 bg-green-50">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {me?.userName.charAt(0) || "M"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">You</span>
                      {me?.isHost && (
                        <Badge variant="outline" className="text-xs border-blue-500 text-blue-600 shrink-0">
                          Host
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {me?.isMuted ? (
                      <MicOff className="w-4 h-4 text-red-500" />
                    ) : (
                      <Mic className="w-4 h-4 text-green-500" />
                    )}
                    {!me?.isVideoOn && <VideoOff className="w-4 h-4 text-gray-400" />}
                  </div>
                </div>

                {/* Other participants */}
                {peers.map((peerData, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {peerData.userName}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium truncate">{peerData.userName}</span>
                        {peerData.isHost && (
                          <Badge variant="outline" className="text-xs border-blue-500 text-blue-600 shrink-0">
                            Host
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {peerData.isMuted ? (
                        <MicOff className="w-4 h-4 text-red-500" />
                      ) : (
                        <Mic className="w-4 h-4 text-green-500" />
                      )}
                      {!peerData.isVideoOn && <VideoOff className="w-4 h-4 text-gray-400" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desktop Discussion Form */}
          {isOpenDiscussion && (
            <div className="border-t bg-gray-50 p-4">
              <div className="mb-3">
                <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Diskusi
                </h3>
              </div>
              <DiscussionForm lessonId={lessonId} />
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {showMobileSidebar && (
        <div className="fixed inset-0 bg-black/50 z-50 lg:hidden">
          <div className="absolute right-0 top-0 h-full w-80 max-w-[90vw] bg-white flex flex-col">
            {/* Mobile Sidebar Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <Users className="w-4 h-4" />
                Peserta ({totalParticipants})
              </h3>
              <Button variant="ghost" size="sm" onClick={() => setShowMobileSidebar(false)} className="h-8 w-8">
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Mobile Participants List */}
            <div className="flex-1 p-4 overflow-y-auto space-y-2">
              {/* Me in participants list */}
              <div className="flex items-center gap-3 p-3 rounded-lg border border-green-200 bg-green-50">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {me?.userName || "M"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium truncate">You</span>
                    {me?.isHost && (
                      <Badge variant="outline" className="text-xs border-blue-500 text-blue-600 shrink-0">
                        Host
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {me?.isMuted ? (
                    <MicOff className="w-4 h-4 text-red-500" />
                  ) : (
                    <Mic className="w-4 h-4 text-green-500" />
                  )}
                  {!me?.isVideoOn && <VideoOff className="w-4 h-4 text-gray-400" />}
                </div>
              </div>

              {/* Other participants */}
              {peers.map((peerData, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-200"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                    {peerData.userName}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium truncate">{peerData.userName}</span>
                      {peerData.isHost && (
                        <Badge variant="outline" className="text-xs border-blue-500 text-blue-600 shrink-0">
                          Host
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    {peerData.isMuted ? (
                      <MicOff className="w-4 h-4 text-red-500" />
                    ) : (
                      <Mic className="w-4 h-4 text-green-500" />
                    )}
                    {!peerData.isVideoOn && <VideoOff className="w-4 h-4 text-gray-400" />}
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Discussion Form */}
            {isOpenDiscussion && (
              <div className="border-t bg-gray-50 p-4">
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Diskusi
                  </h3>
                </div>
                <DiscussionForm lessonId={lessonId} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Controls Footer */}
      <div className="bg-white border-t px-2 sm:px-4 py-3 sm:py-4 shrink-0">
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          {/* Microphone control */}
          <Button
            variant={me?.isMuted ? "destructive" : "secondary"}
            size="lg"
            className="rounded-full w-10 h-10 sm:w-12 sm:h-12 transition-all hover:scale-105"
            onClick={() => onChangeMic()}
          >
            {me?.isMuted ? <MicOff className="w-4 h-4 sm:w-5 sm:h-5" /> : <Mic className="w-4 h-4 sm:w-5 sm:h-5" />}
          </Button>

          {/* Video control */}
          <Button
            variant={!me?.isVideoOn ? "destructive" : "secondary"}
            size="lg"
            className="rounded-full w-10 h-10 sm:w-12 sm:h-12 transition-all hover:scale-105"
            onClick={() => onChangeVideo()}
          >
            {me?.isVideoOn ? (
              <Video className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <VideoOff className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </Button>

          {/* Chat */}
          <Button
            variant={isOpenDiscussion ? "default" : "secondary"}
            size="lg"
            className="rounded-full w-10 h-10 sm:w-12 sm:h-12 transition-all hover:scale-105"
            onClick={() => setIsOpenDiscussion(!isOpenDiscussion)}
          >
            <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          {/* Participants (mobile) */}
          <Button
            variant="secondary"
            size="lg"
            className="rounded-full w-10 h-10 sm:w-12 sm:h-12 lg:hidden transition-all hover:scale-105"
            onClick={() => setShowMobileSidebar(true)}
          >
            <Users className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>

          {/* End call */}
          <Button
            variant="destructive"
            size="lg"
            className="rounded-full w-10 h-10 sm:w-12 sm:h-12 ml-2 sm:ml-4 transition-all hover:scale-105"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>

        {/* Meeting info */}
        <div className="text-center mt-2 sm:mt-3 text-xs sm:text-sm text-gray-500">
          <span className="hidden sm:inline">Id Pertemuan: </span>
          <span className="sm:hidden">ID: </span>
          {lessonId}
        </div>
      </div>
    </div>
  )
}
