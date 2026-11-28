import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4612 } from '../c46/c4612';
import { Component4613 } from '../c46/c4613';
import { Component4614 } from '../c46/c4614';

interface Item1537<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1537 { Compact, Expanded, Hidden }

export interface Component1537Props extends BaseProps {
  label?: string;
  initialMode?: Mode1537;
  children?: ReactNode;
}

function computeItems1537(seed: number, size: number): Item1537[] {
  const items: Item1537[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 336) % 997 });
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

export function Component1537({ id, depth, className, onSelect, label = 'Component 1537', initialMode = Mode1537.Compact }: Component1537Props) {
  const [mode, setMode] = useState<Mode1537>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1537(336, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1537.Compact ? Mode1537.Expanded : Mode1537.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1537.Hidden) return null;

  return (
    <section className={classNames('component-1537', className, mode === Mode1537.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1537.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4612 id={id + '-4612'} depth={depth + 1} onSelect={onSelect} />
        <Component4613 id={id + '-4613'} depth={depth + 1} onSelect={onSelect} />
        <Component4614 id={id + '-4614'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
