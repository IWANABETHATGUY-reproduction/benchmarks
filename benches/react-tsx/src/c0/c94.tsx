import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component283 } from '../c2/c283';
import { Component284 } from '../c2/c284';
import { Component285 } from '../c2/c285';

interface Item94<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode94 { Compact, Expanded, Hidden }

export interface Component94Props extends BaseProps {
  label?: string;
  initialMode?: Mode94;
  children?: ReactNode;
}

function computeItems94(seed: number, size: number): Item94[] {
  const items: Item94[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 324) % 997 });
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

export function Component94({ id, depth, className, onSelect, label = 'Component 94', initialMode = Mode94.Compact }: Component94Props) {
  const [mode, setMode] = useState<Mode94>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems94(324, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode94.Compact ? Mode94.Expanded : Mode94.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode94.Hidden) return null;

  return (
    <section className={classNames('component-94', className, mode === Mode94.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode94.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component283 id={id + '-283'} depth={depth + 1} onSelect={onSelect} />
        <Component284 id={id + '-284'} depth={depth + 1} onSelect={onSelect} />
        <Component285 id={id + '-285'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
