import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FlowNavigator } from './components/FlowNavigator';
import { ArtistMainPage } from './screens/ArtistMainPage';
import { ArtworkDetail } from './screens/ArtworkDetail';
import { CartDrawer } from './screens/CartDrawer';
import { NegotiationInterface } from './screens/NegotiationInterface';
import { AddArtworkModal } from './screens/AddArtworkModal';
import { LoginScreen } from './screens/LoginScreen';
import { CollectorDashboard } from './screens/CollectorDashboard';
import { BuyConfirm } from './screens/BuyConfirm';
import { CollectionDetail } from './screens/CollectionDetail';
import { InventoryManagement } from './screens/InventoryManagement';
import { ConversationsPage } from './screens/ConversationsPage';
import { ArtistDashboard } from './screens/ArtistDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#d1d5db' }}>
        <FlowNavigator />
        <div style={{ display: 'flex', justifyContent: 'center', padding: '20px 16px 40px' }}>
          <div style={{
            width: 375,
            background: 'white',
            border: '2px solid #9ca3af',
            borderRadius: 10,
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
            minHeight: 'calc(100vh - 120px)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <Routes>
              <Route path="/" element={<Navigate to="/artist" replace />} />
              <Route path="/artist" element={<ArtistMainPage />} />
              <Route path="/artwork/:id" element={<ArtworkDetail />} />
              <Route path="/collection/:id" element={<CollectionDetail />} />
              <Route path="/cart" element={<CartDrawer />} />
              <Route path="/negotiate/:id" element={<NegotiationInterface />} />
              <Route path="/add-artwork" element={<AddArtworkModal />} />
              <Route path="/login" element={<LoginScreen />} />
              <Route path="/dashboard" element={<CollectorDashboard />} />
              <Route path="/buy-confirm" element={<BuyConfirm />} />
              <Route path="/inventory" element={<InventoryManagement />} />
              <Route path="/conversations" element={<ConversationsPage />} />
              <Route path="/artist-dashboard" element={<ArtistDashboard />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
