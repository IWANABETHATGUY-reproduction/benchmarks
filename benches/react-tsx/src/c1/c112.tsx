import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component337 } from '../c3/c337';
import { Component338 } from '../c3/c338';
import { Component339 } from '../c3/c339';

interface Item112<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode112 { Compact, Expanded, Hidden }

export interface Component112Props extends BaseProps {
  label?: string;
  initialMode?: Mode112;
  children?: ReactNode;
}

function computeItems112(seed: number, size: number): Item112[] {
  const items: Item112[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 28) % 997 });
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

export function Component112({ id, depth, className, onSelect, label = 'Component 112', initialMode = Mode112.Compact }: Component112Props) {
  const [mode, setMode] = useState<Mode112>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems112(28, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode112.Compact ? Mode112.Expanded : Mode112.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode112.Hidden) return null;

  return (
    <section className={classNames('component-112', className, mode === Mode112.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode112.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component337 id={id + '-337'} depth={depth + 1} onSelect={onSelect} />
        <Component338 id={id + '-338'} depth={depth + 1} onSelect={onSelect} />
        <Component339 id={id + '-339'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
