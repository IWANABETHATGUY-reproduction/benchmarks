import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component4666 } from '../c46/c4666';
import { Component4667 } from '../c46/c4667';
import { Component4668 } from '../c46/c4668';

interface Item1555<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode1555 { Compact, Expanded, Hidden }

export interface Component1555Props extends BaseProps {
  label?: string;
  initialMode?: Mode1555;
  children?: ReactNode;
}

function computeItems1555(seed: number, size: number): Item1555[] {
  const items: Item1555[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 741) % 997 });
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

export function Component1555({ id, depth, className, onSelect, label = 'Component 1555', initialMode = Mode1555.Compact }: Component1555Props) {
  const [mode, setMode] = useState<Mode1555>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems1555(741, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode1555.Compact ? Mode1555.Expanded : Mode1555.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode1555.Hidden) return null;

  return (
    <section className={classNames('component-1555', className, mode === Mode1555.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode1555.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component4666 id={id + '-4666'} depth={depth + 1} onSelect={onSelect} />
        <Component4667 id={id + '-4667'} depth={depth + 1} onSelect={onSelect} />
        <Component4668 id={id + '-4668'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
