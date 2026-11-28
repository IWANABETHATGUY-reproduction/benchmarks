import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4699 } from '../c46/c4699';
import { Component4700 } from '../c47/c4700';
import { Component4701 } from '../c47/c4701';

interface Item1566<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1566 { Compact, Expanded, Hidden }

export interface Component1566Props extends BaseProps {
  label?: string;
  initialMode?: Mode1566;
  children?: ReactNode;
}

function computeItems1566(seed: number, size: number): Item1566[] {
  const items: Item1566[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 843) % 997 });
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

export function Component1566({ id, depth, className, onSelect, label = 'Component 1566', initialMode = Mode1566.Compact }: Component1566Props) {
  const [mode, setMode] = useState<Mode1566>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1566(843, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1566.Compact ? Mode1566.Expanded : Mode1566.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1566.Hidden) return null;

  return (
    <section className={classNames('component-1566', className, mode === Mode1566.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1566.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4699 id={id + '-4699'} depth={depth + 1} onSelect={onSelect} />
        <Component4700 id={id + '-4700'} depth={depth + 1} onSelect={onSelect} />
        <Component4701 id={id + '-4701'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
