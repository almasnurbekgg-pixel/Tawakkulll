import { useState } from 'react';
import { TabType } from './types';
import { useStore } from './store';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Broadcast from './components/Broadcast';
import Subscribers from './components/Subscribers';
import BotSettings from './components/BotSettings';
import BotPreview from './components/BotPreview';
import SetupGuide from './components/SetupGuide';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const { subscribers, messages, settings, addSubscriber, removeSubscriber, sendBroadcast, updateSettings } = useStore();

  const handleToggleDrop = () => {
    updateSettings({ dropActive: !settings.dropActive });
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0a] text-white">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        subscriberCount={subscribers.length}
        dropActive={settings.dropActive}
      />

      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {activeTab === 'dashboard' && (
          <Dashboard
            subscribers={subscribers}
            messages={messages}
            settings={settings}
            onTabChange={(tab) => setActiveTab(tab)}
            onToggleDrop={handleToggleDrop}
          />
        )}
        {activeTab === 'broadcast' && (
          <Broadcast
            subscribers={subscribers}
            messages={messages}
            onSend={sendBroadcast}
          />
        )}
        {activeTab === 'subscribers' && (
          <Subscribers
            subscribers={subscribers}
            onRemove={removeSubscriber}
            onAdd={addSubscriber}
          />
        )}
        {activeTab === 'bot' && (
          <BotSettings
            settings={settings}
            onUpdate={updateSettings}
          />
        )}
        {activeTab === 'preview' && (
          <BotPreview
            settings={settings}
          />
        )}
        {activeTab === 'setup' && (
          <SetupGuide />
        )}
      </main>
    </div>
  );
}
