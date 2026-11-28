import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4414 } from '../c44/c4414';
import { Component4415 } from '../c44/c4415';
import { Component4416 } from '../c44/c4416';

interface Item1471<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1471 { Compact, Expanded, Hidden }

export interface Component1471Props extends BaseProps {
  label?: string;
  initialMode?: Mode1471;
  children?: ReactNode;
}

function computeItems1471(seed: number, size: number): Item1471[] {
  const items: Item1471[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 796) % 997 });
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

export function Component1471({ id, depth, className, onSelect, label = 'Component 1471', initialMode = Mode1471.Compact }: Component1471Props) {
  const [mode, setMode] = useState<Mode1471>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1471(796, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1471.Compact ? Mode1471.Expanded : Mode1471.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1471.Hidden) return null;

  return (
    <section className={classNames('component-1471', className, mode === Mode1471.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1471.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4414 id={id + '-4414'} depth={depth + 1} onSelect={onSelect} />
        <Component4415 id={id + '-4415'} depth={depth + 1} onSelect={onSelect} />
        <Component4416 id={id + '-4416'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
