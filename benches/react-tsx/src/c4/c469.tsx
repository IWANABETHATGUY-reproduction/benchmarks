import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1408 } from '../c14/c1408';
import { Component1409 } from '../c14/c1409';
import { Component1410 } from '../c14/c1410';

interface Item469<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode469 { Compact, Expanded, Hidden }

export interface Component469Props extends BaseProps {
  label?: string;
  initialMode?: Mode469;
  children?: ReactNode;
}

function computeItems469(seed: number, size: number): Item469[] {
  const items: Item469[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 707) % 997 });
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

export function Component469({ id, depth, className, onSelect, label = 'Component 469', initialMode = Mode469.Compact }: Component469Props) {
  const [mode, setMode] = useState<Mode469>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems469(707, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode469.Compact ? Mode469.Expanded : Mode469.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode469.Hidden) return null;

  return (
    <section className={classNames('component-469', className, mode === Mode469.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode469.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1408 id={id + '-1408'} depth={depth + 1} onSelect={onSelect} />
        <Component1409 id={id + '-1409'} depth={depth + 1} onSelect={onSelect} />
        <Component1410 id={id + '-1410'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
