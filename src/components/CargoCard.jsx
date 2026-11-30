import React from 'react';
import { MapPin, PhoneCall, Radio, Trash2, Truck } from 'lucide-react';
import './CargoCard.css';

export default function CargoCard({
  cargo,
  onSelectCargo,
  onDeleteStreamCargo,
}) {
  if (!cargo) return null;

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

        <div className="cargo-card__top-right">
          <span className="cargo-card__status">{cargo.status}</span>
          {onDeleteStreamCargo && (
            <button
              type="button"
              className="cargo-card__delete-btn"
              title="O‘chirish"
              onClick={(e) => {
                e.stopPropagation();
                onDeleteStreamCargo(cargo.id);
              }}
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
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
          <PhoneCall size={14} />
          <span>{cargo.phone}</span>
        </span>
      </div>
    </article>
  );
}