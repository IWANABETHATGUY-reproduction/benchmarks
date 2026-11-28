import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component553 } from '../c5/c553';
import { Component554 } from '../c5/c554';
import { Component555 } from '../c5/c555';

interface Item184<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode184 { Compact, Expanded, Hidden }

export interface Component184Props extends BaseProps {
  label?: string;
  initialMode?: Mode184;
  children?: ReactNode;
}

function computeItems184(seed: number, size: number): Item184[] {
  const items: Item184[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 293) % 997 });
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

export function Component184({ id, depth, className, onSelect, label = 'Component 184', initialMode = Mode184.Compact }: Component184Props) {
  const [mode, setMode] = useState<Mode184>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems184(293, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode184.Compact ? Mode184.Expanded : Mode184.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode184.Hidden) return null;

  return (
    <section className={classNames('component-184', className, mode === Mode184.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode184.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component553 id={id + '-553'} depth={depth + 1} onSelect={onSelect} />
        <Component554 id={id + '-554'} depth={depth + 1} onSelect={onSelect} />
        <Component555 id={id + '-555'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
