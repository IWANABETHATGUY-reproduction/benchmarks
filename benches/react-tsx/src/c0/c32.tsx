import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component97 } from './c97';
import { Component98 } from './c98';
import { Component99 } from './c99';

interface Item32<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode32 { Compact, Expanded, Hidden }

export interface Component32Props extends BaseProps {
  label?: string;
  initialMode?: Mode32;
  children?: ReactNode;
}

function computeItems32(seed: number, size: number): Item32[] {
  const items: Item32[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 720) % 997 });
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

export function Component32({ id, depth, className, onSelect, label = 'Component 32', initialMode = Mode32.Compact }: Component32Props) {
  const [mode, setMode] = useState<Mode32>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems32(720, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode32.Compact ? Mode32.Expanded : Mode32.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode32.Hidden) return null;

  return (
    <section className={classNames('component-32', className, mode === Mode32.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode32.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component97 id={id + '-97'} depth={depth + 1} onSelect={onSelect} />
        <Component98 id={id + '-98'} depth={depth + 1} onSelect={onSelect} />
        <Component99 id={id + '-99'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
