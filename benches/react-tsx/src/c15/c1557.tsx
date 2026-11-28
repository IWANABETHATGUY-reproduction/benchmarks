import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4672 } from '../c46/c4672';
import { Component4673 } from '../c46/c4673';
import { Component4674 } from '../c46/c4674';

interface Item1557<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1557 { Compact, Expanded, Hidden }

export interface Component1557Props extends BaseProps {
  label?: string;
  initialMode?: Mode1557;
  children?: ReactNode;
}

function computeItems1557(seed: number, size: number): Item1557[] {
  const items: Item1557[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 484) % 997 });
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

export function Component1557({ id, depth, className, onSelect, label = 'Component 1557', initialMode = Mode1557.Compact }: Component1557Props) {
  const [mode, setMode] = useState<Mode1557>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1557(484, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1557.Compact ? Mode1557.Expanded : Mode1557.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1557.Hidden) return null;

  return (
    <section className={classNames('component-1557', className, mode === Mode1557.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1557.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4672 id={id + '-4672'} depth={depth + 1} onSelect={onSelect} />
        <Component4673 id={id + '-4673'} depth={depth + 1} onSelect={onSelect} />
        <Component4674 id={id + '-4674'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
