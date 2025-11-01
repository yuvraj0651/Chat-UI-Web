import './App.css'
import ChatMenu from './components/ChatMenu/ChatMenu';
import ChatMessages from './components/ChatMessages/ChatMessages';
import Header from './components/Header/Header';

function App() {

  return (
    <>
      <Header />
      <main className="main-section dark:bg-slate-600 h-screen w-full bg-[url('./assets/chat-wallpaper/light-theme-bg.jpg')] bg-no-repeat bg-cover md:bg-repeat md:bg-contain bg-center dark:bg-[url('./assets/chat-wallpaper/dark-theme-bg-2.jpg')] dark:bg-cover dark:bg-no-repeat">
        <div className="grid grid-cols-12">
          <div className="2xl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-5 sm:col-span-12 xs:col-span-12">
            <ChatMenu />
          </div>
          <div className="col-span-12 md:col-span-7 lg:col-span-8 xl:col-span-8 2xl:col-span-8 relative w-full">
            <ChatMessages />
          </div>
        </div>
      </main>
    </>
  )
}

export default App
