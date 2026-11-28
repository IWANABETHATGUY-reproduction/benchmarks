import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2755 } from '../c27/c2755';
import { Component2756 } from '../c27/c2756';
import { Component2757 } from '../c27/c2757';

interface Item918<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode918 { Compact, Expanded, Hidden }

export interface Component918Props extends BaseProps {
  label?: string;
  initialMode?: Mode918;
  children?: ReactNode;
}

function computeItems918(seed: number, size: number): Item918[] {
  const items: Item918[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 358) % 997 });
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

export function Component918({ id, depth, className, onSelect, label = 'Component 918', initialMode = Mode918.Compact }: Component918Props) {
  const [mode, setMode] = useState<Mode918>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems918(358, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode918.Compact ? Mode918.Expanded : Mode918.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode918.Hidden) return null;

  return (
    <section className={classNames('component-918', className, mode === Mode918.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode918.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2755 id={id + '-2755'} depth={depth + 1} onSelect={onSelect} />
        <Component2756 id={id + '-2756'} depth={depth + 1} onSelect={onSelect} />
        <Component2757 id={id + '-2757'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
