import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './common/Footer';
import { Header } from './common/Header';
import { ProtectedRoute } from './common/ProtectedRoute';
import { ScrollToTop } from './common/ScrollToTop.tsx';
import { EndPage } from './end/EndPage';
import { ExplanationPage } from './end/ExplanationPage';
import { NotFoundPage } from './error/NotFouundPage';
import { PuzzlePage } from './puzzle/PuzzlePage';
import { TopPage } from './top/TpoPage';

export const MainPage: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="app-shell">
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<TopPage />} />
            <Route
              path="/puzzle"
              element={
                <ProtectedRoute requireStarted>
                  <PuzzlePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/end"
              element={
                <ProtectedRoute requireTrueEnd>
                  <EndPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/explanation"
              element={
                <ProtectedRoute requireEndOrFailed>
                  <ExplanationPage />
                </ProtectedRoute>
              }
            />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};