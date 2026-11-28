import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component496 } from '../c4/c496';
import { Component497 } from '../c4/c497';
import { Component498 } from '../c4/c498';

interface Item165<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode165 { Compact, Expanded, Hidden }

export interface Component165Props extends BaseProps {
  label?: string;
  initialMode?: Mode165;
  children?: ReactNode;
}

function computeItems165(seed: number, size: number): Item165[] {
  const items: Item165[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 326) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component165({ id, depth, className, onSelect, label = 'Component 165', initialMode = Mode165.Compact }: Component165Props) {
  const [mode, setMode] = useState<Mode165>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems165(326, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode165.Compact ? Mode165.Expanded : Mode165.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode165.Hidden) return null;

  return (
    <section className={classNames('component-165', className, mode === Mode165.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode165.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component496 id={id + '-496'} depth={depth + 1} onSelect={onSelect} />
        <Component497 id={id + '-497'} depth={depth + 1} onSelect={onSelect} />
        <Component498 id={id + '-498'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
