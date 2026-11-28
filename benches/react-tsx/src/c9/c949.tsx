import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2848 } from '../c28/c2848';
import { Component2849 } from '../c28/c2849';
import { Component2850 } from '../c28/c2850';

interface Item949<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode949 { Compact, Expanded, Hidden }

export interface Component949Props extends BaseProps {
  label?: string;
  initialMode?: Mode949;
  children?: ReactNode;
}

function computeItems949(seed: number, size: number): Item949[] {
  const items: Item949[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 827) % 997 });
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

export function Component949({ id, depth, className, onSelect, label = 'Component 949', initialMode = Mode949.Compact }: Component949Props) {
  const [mode, setMode] = useState<Mode949>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems949(827, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode949.Compact ? Mode949.Expanded : Mode949.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode949.Hidden) return null;

  return (
    <section className={classNames('component-949', className, mode === Mode949.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode949.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2848 id={id + '-2848'} depth={depth + 1} onSelect={onSelect} />
        <Component2849 id={id + '-2849'} depth={depth + 1} onSelect={onSelect} />
        <Component2850 id={id + '-2850'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
