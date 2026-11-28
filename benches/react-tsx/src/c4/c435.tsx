import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1306 } from '../c13/c1306';
import { Component1307 } from '../c13/c1307';
import { Component1308 } from '../c13/c1308';

interface Item435<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode435 { Compact, Expanded, Hidden }

export interface Component435Props extends BaseProps {
  label?: string;
  initialMode?: Mode435;
  children?: ReactNode;
}

function computeItems435(seed: number, size: number): Item435[] {
  const items: Item435[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 876) % 997 });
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

export function Component435({ id, depth, className, onSelect, label = 'Component 435', initialMode = Mode435.Compact }: Component435Props) {
  const [mode, setMode] = useState<Mode435>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems435(876, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode435.Compact ? Mode435.Expanded : Mode435.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode435.Hidden) return null;

  return (
    <section className={classNames('component-435', className, mode === Mode435.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode435.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1306 id={id + '-1306'} depth={depth + 1} onSelect={onSelect} />
        <Component1307 id={id + '-1307'} depth={depth + 1} onSelect={onSelect} />
        <Component1308 id={id + '-1308'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
