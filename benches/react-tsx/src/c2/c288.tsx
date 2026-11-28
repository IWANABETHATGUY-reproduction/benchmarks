import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component865 } from '../c8/c865';
import { Component866 } from '../c8/c866';
import { Component867 } from '../c8/c867';

interface Item288<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode288 { Compact, Expanded, Hidden }

export interface Component288Props extends BaseProps {
  label?: string;
  initialMode?: Mode288;
  children?: ReactNode;
}

function computeItems288(seed: number, size: number): Item288[] {
  const items: Item288[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 972) % 997 });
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

export function Component288({ id, depth, className, onSelect, label = 'Component 288', initialMode = Mode288.Compact }: Component288Props) {
  const [mode, setMode] = useState<Mode288>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems288(972, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode288.Compact ? Mode288.Expanded : Mode288.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode288.Hidden) return null;

  return (
    <section className={classNames('component-288', className, mode === Mode288.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode288.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component865 id={id + '-865'} depth={depth + 1} onSelect={onSelect} />
        <Component866 id={id + '-866'} depth={depth + 1} onSelect={onSelect} />
        <Component867 id={id + '-867'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
