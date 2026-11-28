import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4456 } from '../c44/c4456';
import { Component4457 } from '../c44/c4457';
import { Component4458 } from '../c44/c4458';

interface Item1485<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1485 { Compact, Expanded, Hidden }

export interface Component1485Props extends BaseProps {
  label?: string;
  initialMode?: Mode1485;
  children?: ReactNode;
}

function computeItems1485(seed: number, size: number): Item1485[] {
  const items: Item1485[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 446) % 997 });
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

export function Component1485({ id, depth, className, onSelect, label = 'Component 1485', initialMode = Mode1485.Compact }: Component1485Props) {
  const [mode, setMode] = useState<Mode1485>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1485(446, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1485.Compact ? Mode1485.Expanded : Mode1485.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1485.Hidden) return null;

  return (
    <section className={classNames('component-1485', className, mode === Mode1485.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1485.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4456 id={id + '-4456'} depth={depth + 1} onSelect={onSelect} />
        <Component4457 id={id + '-4457'} depth={depth + 1} onSelect={onSelect} />
        <Component4458 id={id + '-4458'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
