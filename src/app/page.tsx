'use client';

import { useState } from 'react';

const JAVA_VERSIONS = [
  { value: '1.21.4', label: '1.21.4 (Последняя)' },
  { value: '1.21.3', label: '1.21.3' },
  { value: '1.21.2', label: '1.21.2' },
  { value: '1.21.1', label: '1.21.1' },
  { value: '1.21', label: '1.21' },
];

const BEDROCK_VERSIONS = [
  { value: '1.21.132', label: '1.21.132 (Последняя)' },
  { value: '1.21.130', label: '1.21.130' },
  { value: '1.21.120', label: '1.21.120' },
  { value: '1.21.100', label: '1.21.100' },
  { value: '1.21.90', label: '1.21.90' },
];

export default function Home() {
  const [edition, setEdition] = useState<'java' | 'bedrock'>('java');
  const [nickname, setNickname] = useState('');
  const [version, setVersion] = useState('1.21.4');
  const [skinType, setSkinType] = useState<'default' | 'custom'>('default');
  const [skinUrl, setSkinUrl] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handlePlay = () => {
    if (!nickname.trim()) {
      alert('Введите никнейм!');
      return;
    }
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  return (
    <main className="launcher">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <h1>MINECRAFT</h1>
      </div>

      <div className="card">
        <p className="welcome-text">ПИРАТСКИЙ ЛАУНЧЕР</p>
        
        <div className="form-group">
          <label>ВЫБОР ИЗДАНИЯ</label>
          <div className="edition-selector">
            <button
              className={`edition-btn ${edition === 'java' ? 'active' : ''}`}
              onClick={() => {
                setEdition('java');
                setVersion('1.21.4');
              }}
            >
              JAVA EDITION
            </button>
            <button
              className={`edition-btn ${edition === 'bedrock' ? 'active' : ''}`}
              onClick={() => {
                setEdition('bedrock');
                setVersion('1.21.132');
              }}
            >
              BEDROCK EDITION
            </button>
          </div>
        </div>

        <div className="form-group">
          <label>НИКНЕЙМ</label>
          <input
            type="text"
            placeholder="Введите никнейм..."
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={16}
          />
        </div>

        <div className="form-group">
          <label>ВЕРСИЯ</label>
          <select
            value={version}
            onChange={(e) => setVersion(e.target.value)}
          >
            {edition === 'java'
              ? JAVA_VERSIONS.map((v) => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))
              : BEDROCK_VERSIONS.map((v) => (
                  <option key={v.value} value={v.value}>
                    {v.label}
                  </option>
                ))}
          </select>
        </div>

        <div className="form-group">
          <label>СКИН</label>
          <div className="skin-options">
            <button
              className={`skin-option ${skinType === 'default' ? 'active' : ''}`}
              onClick={() => setSkinType('default')}
            >
              СТАНДАРТНЫЙ
            </button>
            <button
              className={`skin-option ${skinType === 'custom' ? 'active' : ''}`}
              onClick={() => setSkinType('custom')}
            >
              СВОЙ СКИН
            </button>
          </div>
          {skinType === 'custom' && (
            <input
              type="text"
              placeholder="Введите URL скина (.png)"
              value={skinUrl}
              onChange={(e) => setSkinUrl(e.target.value)}
              style={{ marginTop: '10px' }}
            />
          )}
        </div>

        <button className="play-btn" onClick={handlePlay}>
          ИГРАТЬ
        </button>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>
              {edition === 'java' ? 'JAVA EDITION' : 'BEDROCK EDITION'}
            </h2>

            <div className="version-info">
              <p>
                Версия: <span>{version}</span> | Ник: <span>{nickname}</span>
              </p>
            </div>

            {edition === 'java' ? (
              <>
                <div className="modal-section">
                  <h3>📥 СКАЧАТЬ ЛАУНЧЕР</h3>
                  <div className="download-links">
                    <a
                      href="https://tlauncher.org/en/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      TLauncher (Рекомендуется)
                    </a>
                    <a
                      href="https://www.tlaunchers.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      TLauncher (Зеркало)
                    </a>
                  </div>
                </div>

                <div className="modal-section">
                  <h3>📋 ИНСТРУКЦИЯ ПО УСТАНОВКЕ</h3>
                  <p>
                    1. Скачайте TLauncher с официального сайта<br/>
                    2. Запустите установщик<br/>
                    3. При первом запуске введите никнейм: <strong>{nickname}</strong><br/>
                    4. Выберите версию <strong>{version}</strong><br/>
                    5. Нажмите "Играть" - игра запустится в офлайн режиме
                  </p>
                </div>

                <div className="modal-section">
                  <h3>🎮 НАСТРОЙКА СКИНА</h3>
                  {skinType === 'custom' && skinUrl ? (
                    <p>
                      Ваш скин будет автоматически загружен из URL:<br/>
                      <strong>{skinUrl}</strong>
                    </p>
                  ) : (
                    <p>
                      Будет использован стандартный скин Стива.<br/>
                      Для кастомного скина добавьте ссылку на .png файл (64x64 или 64x32).
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="warning">
                  <p>
                    ⚠️ Для Bedrock Edition требуется установка через Xbox App или
                    официальный лаунчер Microsoft.
                  </p>
                </div>

                <div className="modal-section">
                  <h3>📥 СПОСОБ 1: ЧЕРЕЗ XBOX APP</h3>
                  <div className="download-links">
                    <a
                      href="https://www.xbox.com/ru-ru/store/minecraft-bedrock-edition/9pnxkn9s7b0v"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      Xbox App (Бесплатная пробная версия)
                    </a>
                  </div>
                  <p style={{ marginTop: '10px', fontSize: '14px' }}>
                    После установки пробной версии используйте:
                    <br/>
                    <strong>MinecraftBedrockUnlocker</strong> для разблокировки полной версии
                  </p>
                </div>

                <div className="modal-section">
                  <h3>📥 СПОСОБ 2: UNLOCKER (РЕКОМЕНДУЕТСЯ)</h3>
                  <div className="download-links">
                    <a
                      href="https://github.com/CoelhoFZ/MinecraftBedrockUnlocker/releases/latest"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      MinecraftBedrockUnlocker (GitHub)
                    </a>
                  </div>
                  <p style={{ marginTop: '10px', fontSize: '14px' }}>
                    Требования: Windows 10/11 (64-bit) + Xbox App версия Minecraft
                  </p>
                </div>

                <div className="modal-section">
                  <h3>📋 ИНСТРУКЦИЯ</h3>
                  <p>
                    1. Установите Minecraft Bedrock через Xbox App (бесплатно)<br/>
                    2. Скачайте MinecraftBedrockUnlocker<br/>
                    3. Запустите от имени администратора<br/>
                    4. Выберите [1] Unlock Game<br/>
                    5. Запустите Minecraft через Xbox App / Gaming Services<br/>
                    <br/>
                    При первом запуске используйте ник: <strong>{nickname}</strong>
                  </p>
                </div>

                <div className="modal-section">
                  <h3>💻 ALTERNATIVE LAUNCHER</h3>
                  <div className="download-links">
                    <a
                      href="https://github.com/BedrockLauncher/BedrockLauncher/releases"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="download-btn"
                    >
                      BedrockLauncher (GitHub)
                    </a>
                  </div>
                </div>
              </>
            )}

            <div className="divider" />

            <div className="modal-section">
              <h3>⚙️ ЗАВИСИМОСТИ</h3>
              {edition === 'java' ? (
                <p>
                  TLauncher автоматически установит нужную версию Java.<br/>
                  Дополнительно: VC++ Runtime (обычно уже установлен в системе)
                </p>
              ) : (
                <p>
                  • Windows 10/11 (64-bit)<br/>
                  • Xbox App + Gaming Services<br/>
                  • VC++ Runtime 2015-2022<br/>
                  • Включенный Developer Mode в Windows
                </p>
              )}
            </div>

            <button className="close-btn" onClick={closeModal}>
              ЗАКРЫТЬ
            </button>
          </div>
        </div>
      )}
    </main>
  );
}