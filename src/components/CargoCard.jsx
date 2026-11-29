import React from 'react';
import { MapPin, Phone, Radio, Truck } from 'lucide-react';
import './CargoCard.css';

export default function CargoCard({ cargo, onSelectCargo, talkingLabel }) {
  const displayStatus =
    cargo.status === 'Gaplashmoqda' && talkingLabel
      ? talkingLabel
      : cargo.status;

  return (
    <article
      className="cargo-card"
      onClick={() => onSelectCargo && onSelectCargo(cargo)}
    >
      <div className="cargo-card__top">
        <span className="cargo-card__channel">
          <Radio size={13} />
          <span>{cargo.channelName}</span>
        </span>
        <span className="cargo-card__status">{displayStatus}</span>
      </div>

      <div className="cargo-card__route">
        <span>
          #{cargo.seqNumber} • {cargo.fromCountry} ({cargo.fromCity})
        </span>
        <span className="cargo-card__arrow">→</span>
        <span>
          {cargo.toCountry} ({cargo.toCity})
        </span>
      </div>

      <div className="cargo-card__details">
        <div className="cargo-card__detail">
          <Truck size={15} />
          <span>
            {cargo.cargoType} • {cargo.weight} • {cargo.transportType}
          </span>
        </div>
        <div className="cargo-card__detail">
          <MapPin size={15} />
          <span>{cargo.timeAgo}</span>
        </div>
      </div>

      <div className="cargo-card__bottom">
        <span className="cargo-card__price">{cargo.price}</span>
        <span className="cargo-card__phone">
          <Phone size={14} />
          <span>{cargo.phone}</span>
        </span>
      </div>
    </article>
  );
}