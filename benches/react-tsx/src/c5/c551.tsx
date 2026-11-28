import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1654 } from '../c16/c1654';
import { Component1655 } from '../c16/c1655';
import { Component1656 } from '../c16/c1656';

interface Item551<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode551 { Compact, Expanded, Hidden }

export interface Component551Props extends BaseProps {
  label?: string;
  initialMode?: Mode551;
  children?: ReactNode;
}

function computeItems551(seed: number, size: number): Item551[] {
  const items: Item551[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 97) % 997 });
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

export function Component551({ id, depth, className, onSelect, label = 'Component 551', initialMode = Mode551.Compact }: Component551Props) {
  const [mode, setMode] = useState<Mode551>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems551(97, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode551.Compact ? Mode551.Expanded : Mode551.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode551.Hidden) return null;

  return (
    <section className={classNames('component-551', className, mode === Mode551.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode551.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1654 id={id + '-1654'} depth={depth + 1} onSelect={onSelect} />
        <Component1655 id={id + '-1655'} depth={depth + 1} onSelect={onSelect} />
        <Component1656 id={id + '-1656'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
