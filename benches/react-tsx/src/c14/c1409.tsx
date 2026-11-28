import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4228 } from '../c42/c4228';
import { Component4229 } from '../c42/c4229';
import { Component4230 } from '../c42/c4230';

interface Item1409<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1409 { Compact, Expanded, Hidden }

export interface Component1409Props extends BaseProps {
  label?: string;
  initialMode?: Mode1409;
  children?: ReactNode;
}

function computeItems1409(seed: number, size: number): Item1409[] {
  const items: Item1409[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 795) % 997 });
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

export function Component1409({ id, depth, className, onSelect, label = 'Component 1409', initialMode = Mode1409.Compact }: Component1409Props) {
  const [mode, setMode] = useState<Mode1409>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1409(795, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1409.Compact ? Mode1409.Expanded : Mode1409.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1409.Hidden) return null;

  return (
    <section className={classNames('component-1409', className, mode === Mode1409.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1409.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4228 id={id + '-4228'} depth={depth + 1} onSelect={onSelect} />
        <Component4229 id={id + '-4229'} depth={depth + 1} onSelect={onSelect} />
        <Component4230 id={id + '-4230'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
