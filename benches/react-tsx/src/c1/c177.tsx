import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component532 } from '../c5/c532';
import { Component533 } from '../c5/c533';
import { Component534 } from '../c5/c534';

interface Item177<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode177 { Compact, Expanded, Hidden }

export interface Component177Props extends BaseProps {
  label?: string;
  initialMode?: Mode177;
  children?: ReactNode;
}

function computeItems177(seed: number, size: number): Item177[] {
  const items: Item177[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 124) % 997 });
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

export function Component177({ id, depth, className, onSelect, label = 'Component 177', initialMode = Mode177.Compact }: Component177Props) {
  const [mode, setMode] = useState<Mode177>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems177(124, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode177.Compact ? Mode177.Expanded : Mode177.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode177.Hidden) return null;

  return (
    <section className={classNames('component-177', className, mode === Mode177.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode177.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component532 id={id + '-532'} depth={depth + 1} onSelect={onSelect} />
        <Component533 id={id + '-533'} depth={depth + 1} onSelect={onSelect} />
        <Component534 id={id + '-534'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
